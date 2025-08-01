#!/usr/bin/env python3
# scrape_carrier.py
import urllib3
urllib3.disable_warnings(urllib3.exceptions.InsecureRequestWarning)

import requests
from bs4 import BeautifulSoup
import json
import time

# 品牌主站点和特定产品页（这里以 Air Conditioners 为例）
BASE_URL = 'https://www.carrier.com'
PRODUCT_LIST_URL = 'https://www.carrier.com/residential/en/us/products/air-conditioners/'

HEADERS = {
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)'
}

def get_product_lines():
    """抓取所有产品系列名称及其详情页链接"""
    resp = requests.get(PRODUCT_LIST_URL, headers=HEADERS, verify=False)
    resp.raise_for_status()
    print("Status:", resp.status_code)
    print(resp.text[:1000])
    soup = BeautifulSoup(resp.text, 'lxml')
    lines = []
    # 根据页面中系列卡片的链接选择器抓取，示例使用假设的 class 名
    for a in soup.select('a.category-card__link'):
        name = a.get_text(strip=True)
        href = a.get('href')
        if href and href.startswith('/'):
            lines.append({
                'name': name,
                'url': BASE_URL + href
            })
    return lines

def get_models_for_line(line):
    """进入每个系列页面，抓取型号表格中的若干列数据"""
    resp = requests.get(line['url'], headers=HEADERS, verify=False)
    resp.raise_for_status()
    soup = BeautifulSoup(resp.text, 'lxml')

    models = []
    # 假设技术规格在 <table class="technical-specs"> 里
    table = soup.select_one('table.technical-specs')
    if not table:
        return models

    for tr in table.select('tbody tr'):
        cols = [td.get_text(strip=True) for td in tr.select('td')]
        # 假设前四列依次是 型号、Voltage、Phase、SEER
        if len(cols) >= 4:
            models.append({
                'name': cols[0],
                'voltage': cols[1],
                'phase': cols[2],
                'seer': cols[3]
            })
    return models

def main():
    catalog = {
        'brand': 'Carrier',
        'productLines': []
    }

    lines = get_product_lines()
    for line in lines:
        print(f"{line['name']} → {line['url']}")
        models = get_models_for_line(line)
        catalog['productLines'].append({
            'name': line['name'],
            'models': models
        })
        # 避免对方服务器压力过大，加个延时
        time.sleep(1)

    # 写入 JSON 文件
    with open('carrier_catalog.json', 'w', encoding='utf-8') as f:
        json.dump(catalog, f, ensure_ascii=False, indent=2)
    print(f"Generated carrier_catalog.json with {len(catalog['productLines'])} product lines.")

if __name__ == '__main__':
    main()
