#!/usr/bin/env python3
"""Диагностика: чому межі районів/міста не зібралися в кільця.
Використання: python3 -I dbg_admin.py <kyiv.pickle>"""
import pickle, sys, collections
D = pickle.load(open(sys.argv[1], 'rb'))
WT = {w[0]: w for w in D['ways']}
rels = D['rels']
print('rels', len(rels))
c = collections.Counter()
for rid, tg, mem in rels:
    c[(tg.get('type'), tg.get('admin_level'), tg.get('boundary'))] += 1
for k, v in c.most_common(40):
    print(v, k)
for want in (421866, 1754928, 1754513, 2265598, 2604847):
    for rid, tg, mem in rels:
        if rid != want:
            continue
        wids = [m[1] for m in mem if m[0] == 'w']
        have = [w for w in wids if w in WT]
        print('\nrel', rid, tg.get('name'), tg.get('admin_level'), 'members', len(mem), 'ways', len(wids), 'in pickle', len(have))
        if have:
            t = WT[have[0]]
            print('  first way tags', t[1], 'nodes', len(t[2]))
