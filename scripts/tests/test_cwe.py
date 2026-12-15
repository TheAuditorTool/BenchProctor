#!/usr/bin/env python3
"""CWE identifiers, taxonomy boundaries and naming precision."""

from __future__ import annotations

import sys
import unittest
from pathlib import Path
from unittest.mock import patch

with patch.object(sys, "path", [str(Path(__file__).resolve().parent), *sys.path]):
    from _scorer_paths import SCRIPTS

    sys.path.insert(0, str(SCRIPTS))
    from shared import cwe, sarif_reader
    from shared.errors import Code, Refused


class CweReading(unittest.TestCase):
    def test_a_rule_id_names_a_cwe_only_when_it_says_so(self):
        for rule_id, want in (("89", {89}), ("CWE-89", {89}), ("cwe-089", {89}), ("CWE-89-2", {89}), ("java/CWE-089/SqlTainted", {89}),
                              ("G306", set()), ("B608", set()), ("S2076", set()), ("py/sql-injection", set())):
            self.assertEqual(cwe.cwes_from_text(rule_id), want, rule_id)

    def test_a_tag_naming_two_cwes_names_both_and_a_bare_number_among_tags_names_none(self):
        self.assertEqual(cwe.cwe_candidates_from_props({"tags": ["CWE-89: SQL Injection, CWE-943", "89", "security"]}), {89, 943})

    def test_the_cwe_keys_of_a_properties_bag(self):
        for key in ("cwe", "cwe-id", "cweId", "cweid", "CWE"):
            self.assertEqual(cwe.cwe_candidates_from_props({key: "CWE-79"}), {79}, key)
        self.assertEqual(cwe.cwe_candidates_from_props({"cwe": ["CWE-79", 89]}), {79, 89})

    def test_a_long_number_is_read_whole(self):
        self.assertEqual(cwe.cwes_from_text("cwe-00089"), {89})
        self.assertEqual(cwe.cwes_from_text("CWE-12345"), {12345}, "a number longer than any CWE was cut to a CWE that exists")
        for endless in ("CWE-" + "9" * 5000, "9" * 5000, "cwe-1234567890"):
            self.assertEqual(cwe.cwes_from_text(endless), set(), "a run of digits no CWE has was read as one")

    def test_the_naming_score(self):
        for cwes, truth, share in (
            ({89}, 89, 1.0),
            ({564}, 89, 1.0),
            ({89, 90, 943}, 89, 0.5),
            ({327, 328}, 328, 0.5),
            ({94, 95, 79, 116}, 94, 0.5),
            ({89, 20, 116}, 89, 1.0),
            ({338}, 330, 1.0),
            ({798}, 330, 0.0),
            ({90}, 89, 0.0),
            ({306, 862}, 306, 1.0),
            ({916}, 328, 0.0),
            ({759}, 916, 1.0),
        ):
            self.assertEqual(cwe.naming_score(cwes, truth), share, (cwes, truth))

    def test_the_families_are_disjoint_and_each_is_headed_by_its_own_cwe(self):
        seen: dict = {}
        for families in (cwe.CWE_FAMILIES, cwe.ENTRY_FAMILIES):
            for head, members in families.items():
                self.assertIn(head, members)
                for number in members:
                    self.assertNotIn(number, seen, "CWE-%d is in two families" % number)
                    seen[number] = head

    def test_taxon_guid_and_position_must_agree(self):
        run = {"taxonomies": [{"name": "CWE", "taxa": [{"id": "89", "guid": "sql"}, {"id": "79", "guid": "xss"}]}]}
        ref = {"toolComponent": {"index": 0}, "guid": "sql", "index": 1}
        with self.assertRaisesRegex(Refused, "conflicting CWE taxon"):
            cwe.reference_cwes(ref, run, cwe.cwe_taxa_by_guid(run))

    def test_standard_taxonomy_cannot_lend_a_cwe_to_a_custom_extension(self):
        pack = "a46f1040-6b82-4860-b729-092e48b1cb95"
        extension = {"name": "Quality", "guid": pack, "taxa": [{"id": "Style", "guid": "style"}]}
        standard = {"name": "CWE", "taxa": [{"id": "89"}]}
        for tables in ([], [standard], [dict(standard, guid="standard")]):
            for ref in (
                {"index": 0, "toolComponent": {"index": 0, "guid": pack.upper()}},
                {"index": 0, "toolComponent": {"index": 0, "name": "Quality"}},
                {"index": 0, "guid": "style", "toolComponent": {"index": 0}},
                {"id": "Style", "index": 0, "toolComponent": {"guid": pack}},
            ):
                rule = {"id": "check", "relationships": [{"target": ref, "kinds": ["superset"]}]}
                run = {"tool": {"driver": {"name": "D", "rules": [rule]}, "extensions": [extension]},
                       "taxonomies": tables, "results": [{"taxa": [ref]}, {"ruleId": "check"}]}
                with self.subTest(tables=tables, ref=ref):
                    context, = sarif_reader.validated_runs({"runs": [run]})
                    self.assertEqual([row[3] for row in context.findings], [set(), set()])

    def test_custom_and_standard_taxonomy_positions_require_an_unambiguous_owner(self):
        custom = {"name": "Quality", "guid": "plugin", "taxa": [{"id": "Style"}]}
        standard = {"name": "CWE", "guid": "standard", "taxa": [{"id": "89", "guid": "sql"}]}
        run = {"tool": {"extensions": [custom]}, "taxonomies": [standard]}
        known = cwe.cwe_taxa_by_guid(run)
        for component in ({"index": 0}, {"index": 1, "guid": "plugin"},
                          {"index": 0, "guid": "plugin", "name": "CWE"},
                          {"index": 0, "guid": "standard", "name": "Quality"}):
            with self.subTest(component=component):
                with self.assertRaises(Refused) as raised:
                    cwe.reference_cwes({"index": 0, "toolComponent": component}, run, known)
                self.assertEqual(raised.exception.code, Code.INVALID_TAXON)
        for ref in ({"toolComponent": {"index": 0, "name": "CWE"}},
                    {"toolComponent": {"index": 0, "guid": "standard"}},
                    {"toolComponent": {"index": 0}, "guid": "sql"}):
            self.assertEqual(cwe.reference_cwes(dict(ref, index=0), run, known), {89})
        other = dict(run, taxonomies=[dict(standard, name="CAPEC")])
        self.assertEqual(cwe.reference_cwes({"index": 0, "toolComponent": {"index": 0}}, other, {}), set())
        with self.assertRaisesRegex(Refused, "conflicting custom taxonomy component guid"):
            cwe.reference_cwes({"index": 0, "toolComponent": {"index": 0, "guid": "wrong"}}, {"tool": run["tool"]}, {})

    def test_driver_custom_taxa_do_not_supply_cwes(self):
        driver = {"name": "Quality", "guid": "driver", "taxa": [{"id": "CWE-89"}]}
        run = {"tool": {"driver": driver}, "taxonomies": [{"name": "CWE", "taxa": [{"id": "89", "guid": "sql"}]}]}
        known = cwe.cwe_taxa_by_guid(run)
        for component in ({}, {"guid": "driver"}, {"name": "Quality"}):
            ref = {"index": 0, "id": "CWE-89", "toolComponent": component}
            self.assertEqual(cwe.reference_cwes(ref, run, known), set())
        self.assertEqual(cwe.reference_cwes({"index": 0, "toolComponent": {"index": 0}}, run, known), {89})
        self.assertEqual(cwe.reference_cwes({"index": 0, "guid": "sql"}, run, known), {89})
        self.assertEqual(cwe.reference_cwes({"id": "CWE-79"}, run, known), {79})

    def test_custom_taxon_selectors_must_agree(self):
        custom = {"name": "Quality", "guid": "plugin", "taxa": [
            {"id": "Style", "guid": "style"}, {"id": "QualityCheck", "guid": "quality"}]}
        standard = {"name": "CWE", "guid": "standard", "taxa": [{"id": "89"}, {"id": "79", "guid": "xss"}]}
        other = {"name": "Other", "taxa": [{"id": "Test", "guid": "other"}]}
        run = {"tool": {"extensions": [custom, other]}, "taxonomies": [standard]}
        known = cwe.cwe_taxa_by_guid(run)
        self.assertEqual(cwe.reference_cwes({"guid": "style"}, run, known), set())
        for selector, descriptor in (
            ({"guid": "plugin"}, {"index": 0, "id": "QualityCheck"}),
            ({"guid": "plugin"}, {"index": 0, "guid": "quality"}),
            ({"guid": "plugin"}, {"index": 9, "id": "Style", "guid": "quality"}),
            ({"guid": "plugin"}, {"id": "Style", "guid": "wrong"}),
            ({"guid": "plugin"}, {"guid": "other"}),
            ({"guid": "plugin"}, {"guid": "xss"}),
            ({"name": "CWE"}, {"index": 0, "guid": "style"}),
            ({"guid": "standard"}, {"index": 0, "guid": "style"}),
        ):
            with self.subTest(selector=selector, descriptor=descriptor):
                with self.assertRaises(Refused) as raised:
                    cwe.reference_cwes(dict(descriptor, toolComponent=selector), run, known)
                self.assertEqual(raised.exception.code, Code.INVALID_TAXON)

    def test_numeric_reference_must_agree_with_the_local_guid_even_without_an_index(self):
        run = {"taxonomies": [{"name": "CWE", "taxa": [{"id": "89", "guid": "sql"}]}]}
        known = cwe.cwe_taxa_by_guid(run)
        for position in ({}, {"index": 0}, {"index": 42}):
            ref = {"toolComponent": {"index": 0}, "id": "89", **position}
            self.assertEqual(cwe.reference_cwes(dict(ref, guid="sql"), run, known), {89})
            with self.subTest(position=position), self.assertRaisesRegex(Refused, "conflicting CWE taxon"):
                cwe.reference_cwes(dict(ref, guid="other"), run, known)

    def test_symbolic_id_must_match_the_descriptor_selected_by_guid(self):
        guid = "a46f1040-6b82-4860-b729-092e48b1cb95"
        run = {"taxonomies": [{"name": "CWE", "taxa": [
            {"id": "SqlInjection", "name": "CWE89", "guid": guid},
            {"id": "OtherName", "name": "CWE89"},
        ]}]}
        known = cwe.cwe_taxa_by_guid(run)
        for component in ({}, {"toolComponent": {"index": 0}}, {"toolComponent": {"name": "CWE"}}):
            for position in ({}, {"index": -1}, {"index": 0}, {"index": 99}):
                ref = {"guid": guid.upper(), **component, **position}
                self.assertEqual(cwe.reference_cwes(dict(ref, id="SqlInjection"), run, known), {89})
                for conflicting in ("Unknown", "OtherName"):
                    with self.subTest(ref=ref, conflicting=conflicting):
                        with self.assertRaises(Refused) as raised:
                            cwe.reference_cwes(dict(ref, id=conflicting), run, known)
                        self.assertEqual(raised.exception.code, Code.INVALID_TAXON)
        with self.assertRaisesRegex(Refused, "conflicting CWE taxon"):
            cwe.reference_cwes({"id": "SqlInjection", "guid": guid, "index": 1}, run, known)
        run["taxonomies"].append({"name": "CWE 4.1", "taxa": [{"id": "OtherName", "name": "CWE89", "guid": guid}]})
        known = cwe.cwe_taxa_by_guid(run)
        ref = {"id": "OtherName", "guid": guid}
        self.assertEqual(cwe.reference_cwes(dict(ref, toolComponent={"index": 1}), run, known), {89})
        with self.assertRaisesRegex(Refused, "conflicting CWE taxon"):
            cwe.reference_cwes(dict(ref, toolComponent={"index": 0}), run, known)

    def test_taxonomy_selectors_cannot_disagree_when_one_component_lacks_a_guid(self):
        run = {"taxonomies": [{"name": "CWE"}, {"name": "CAPEC", "guid": "capec"},
                              {"name": "CWE 4.1", "guid": "other"}]}
        for component in ({"index": 0, "guid": "capec"}, {"index": 0, "guid": "other"},
                          {"name": "CWE", "guid": "other"}, {"name": "CWE", "index": 2}):
            with self.subTest(component=component), self.assertRaisesRegex(Refused, "conflicting taxonomy"):
                cwe.reference_cwes({"id": "89", "toolComponent": component}, run, {})
        self.assertEqual(cwe.reference_cwes({"id": "89", "toolComponent": {"index": 0, "guid": "new"}}, run, {}), {89})

    def test_a_taxon_guid_cannot_move_between_local_cwe_taxonomies(self):
        run = {"taxonomies": [{"name": "CWE 4.1", "taxa": [{"id": "79", "guid": "html"}]},
                              {"name": "CWE 4.2", "guid": "second", "taxa": [{"id": "89", "guid": "sql"}]}]}
        guids = cwe.cwe_taxa_by_guid(run)
        for component in ({"index": 1}, {"name": "CWE 4.2"}, {"guid": "second"}):
            with self.subTest(component=component), self.assertRaisesRegex(Refused, "conflicting CWE taxon"):
                cwe.reference_cwes({"guid": "html", "toolComponent": component}, run, guids)
        self.assertEqual(cwe.reference_cwes({"guid": "html"}, run, guids), {79})
        self.assertEqual(cwe.reference_cwes({"guid": "sql", "toolComponent": {"index": 1}}, run, guids), {89})

    def test_a_local_taxon_guid_cannot_override_an_unresolved_owner(self):
        run = {"taxonomies": [{"name": "CWE", "guid": "known", "taxa": [{"id": "89", "guid": "sql"}]}]}
        known = cwe.cwe_taxa_by_guid(run)
        for selector in ({"guid": "unknown"}, {"index": 1}, {"name": "CWE", "guid": "unknown"}, {"index": 99, "name": "CWE"}):
            with self.subTest(selector=selector), self.assertRaisesRegex(Refused, "taxonomy component") as raised:
                cwe.reference_cwes({"guid": "sql", "toolComponent": selector}, run, known)
            self.assertEqual(raised.exception.code, Code.INVALID_TAXON)
        self.assertEqual(cwe.reference_cwes({"guid": "sql", "toolComponent": {"guid": "known"}}, run, known), {89})

    def test_external_symbolic_taxon_needs_self_contained_evidence(self):
        run = {"externalPropertyFileReferences": {"taxonomies": [{"location": {"uri": "cwe.sarif"}}]}}
        ref = {"id": "SqlInjection", "toolComponent": {"name": "CWE"}}
        for item in (ref, dict(ref, index=-1), dict(ref, index=7)):
            with self.subTest(item=item), self.assertRaisesRegex(Refused, "external file"):
                cwe.reference_cwes(item, run, {})
        self.assertEqual(cwe.reference_cwes(dict(ref, id="89"), run, {}), {89})
        self.assertEqual(cwe.reference_cwes(dict(ref, toolComponent={"name": "CAPEC"}), run, {}), set())

    def test_symbolic_id_selects_a_unique_local_cwe(self):
        taxon = {"id": "SqlInjection", "name": "CWE89"}
        run: dict = {"taxonomies": [{"name": "CWE", "taxa": [taxon]}]}
        ref = {"toolComponent": {"name": "CWE"}, "id": "SqlInjection"}
        for lookup in (ref, dict(ref, index=0), dict(ref, index=999)):
            self.assertEqual(cwe.reference_cwes(lookup, run, {}), {89})
        run["taxonomies"][0]["taxa"].append({"id": "HTML", "name": "CWE79", "guid": "html"})
        for extra in ({"index": 1}, {"guid": "html"}, {"index": 999, "guid": "html"}):
            with self.assertRaisesRegex(Refused, "conflicting"):
                cwe.reference_cwes(dict(ref, **extra), run, cwe.cwe_taxa_by_guid(run))
        run["taxonomies"][0]["taxa"].append(dict(taxon, name="CWE78"))
        with self.assertRaisesRegex(Refused, "ambiguous"):
            cwe.reference_cwes(ref, run, {})


if __name__ == "__main__":
    unittest.main()
