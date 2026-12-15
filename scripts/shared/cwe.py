"""CWE taxonomy references, published families and naming precision."""

from __future__ import annotations

import re

from .errors import Code, Refused


# Families include the class and selected narrower weaknesses in MITRE CWE view 1000.
# Scoring.md lists every member and every exclusion.
CWE_FAMILIES = {
    22: (22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40),
    78: (78,),
    79: (79, 80, 81, 82, 83, 84, 85, 86, 87),
    89: (89, 564),
    90: (90,),
    94: (94, 95, 96, 97, 1336),
    117: (117,),
    121: (121,),
    122: (122,),
    126: (126,),
    134: (134,),
    190: (190, 680),
    295: (295, 296, 297, 298, 299, 370, 599),
    327: (327, 780, 1240),
    328: (328,),
    330: (330, 331, 332, 333, 334, 335, 336, 337, 338, 339, 340, 341, 342, 343, 1241),
    347: (347,),
    369: (369,),
    401: (401,),
    415: (415,),
    416: (416,),
    457: (457,),
    476: (476,),
    501: (501,),
    502: (502,),
    601: (601,),
    611: (611,),
    614: (614,),
    639: (639, 566),
    643: (643,),
    916: (916, 759, 760),
    918: (918,),
    1236: (1236,),
}

#: The front-door families of the applications: a missing control at the entry.
ENTRY_FAMILIES = {
    20: (20, 179, 180, 181, 1284, 1285, 1286, 1287, 1288, 1289),
    306: (306, 288, 425),
}

# All immediate ChildOf parents in MITRE CWE view 1000. They earn half credit
# for application identification and are reported separately on standalone cases.
CWE_PARENTS = {
    22: (706,),  # Path Traversal -> Use of Incorrectly-Resolved Name or Reference
    78: (77,),  # OS Command Injection -> Command Injection
    79: (74,),  # Cross-site Scripting -> Injection
    89: (943,),  # SQL Injection -> Improper Neutralization in Data Query Logic
    90: (943,),  # LDAP Injection -> Improper Neutralization in Data Query Logic
    94: (74, 913),  # Code Injection -> Injection; Improper Control of Dynamically-Managed Code Resources
    117: (116,),  # Log injection -> Improper Encoding or Escaping of Output
    121: (787, 788),  # Stack-based Buffer Overflow -> Out-of-bounds Write; Access of Memory Location After End of Buffer
    122: (787, 788),  # Heap-based Buffer Overflow -> Out-of-bounds Write; Access of Memory Location After End of Buffer
    126: (125, 788),  # Buffer Over-read -> Out-of-bounds Read; Access of Memory Location After End of Buffer
    134: (668,),  # Use of Externally-Controlled Format String -> Exposure of Resource to Wrong Sphere
    190: (682,),  # Integer Overflow or Wraparound -> Incorrect Calculation
    295: (287,),  # Certificate validation -> Improper Authentication
    327: (693,),  # Use of a Broken or Risky Cryptographic Algorithm -> Protection Mechanism Failure
    328: (326, 327),  # Use of Weak Hash -> Inadequate Encryption Strength; Use of a Broken or Risky Cryptographic Algorithm
    330: (693,),  # Use of Insufficiently Random Values -> Protection Mechanism Failure
    347: (345,),  # Signature verification -> Insufficient Verification of Data Authenticity
    369: (682,),  # Divide By Zero -> Incorrect Calculation
    401: (772,),  # Missing Release of Memory after Effective Lifetime -> Missing Release of Resource after Effective Lifetime
    415: (666, 825, 1341),  # Double Free -> Operation on Resource in Wrong Phase of Lifetime; Expired Pointer Dereference; Multiple Releases of Same Resource or Handle
    416: (825,),  # Use After Free -> Expired Pointer Dereference
    457: (908,),  # Use of Uninitialized Variable -> Use of Uninitialized Resource
    476: (710, 754),  # NULL Pointer Dereference -> Improper Adherence to Coding Standards; Improper Check for Unusual or Exceptional Conditions
    501: (664,),  # Trust Boundary Violation -> Improper Control of a Resource Through its Lifetime
    502: (913,),  # Deserialization of Untrusted Data -> Improper Control of Dynamically-Managed Code Resources
    601: (610,),  # Open Redirect -> Externally Controlled Reference to a Resource in Another Sphere
    611: (610,),  # XML External Entity Reference -> Externally Controlled Reference to a Resource in Another Sphere
    614: (319,),  # Sensitive Cookie Without 'Secure' Attribute -> Cleartext Transmission of Sensitive Information
    639: (863,),  # Authorization Bypass Through User-Controlled Key -> Incorrect Authorization
    643: (91, 943),  # XPath Injection -> XML Injection; Improper Neutralization in Data Query Logic
    916: (328,),  # Use of Password Hash With Insufficient Computational Effort -> Use of Weak Hash
    918: (441,),  # Server-Side Request Forgery -> Unintended Proxy or Intermediary
    1236: (74,),  # CSV formula injection -> Injection
}

# A match inside a longer digit sequence could credit an unrelated CWE.
_CWE_TEXT = re.compile(r"(?<![^\W_])CWE(?:[-_ ]?ID)?[-_/: ]? *([0-9]{1,9})(?![^\W_])", re.I)
_CWE_TAXONOMY = re.compile(r"(?:MITRE\s+)?(?:CWE|Common Weakness Enumeration)(?:[ _-]+v?[0-9]+(?:\.[0-9]+)*)?", re.I)


def cwes_from_text(value, bare=True):
    """Extract complete CWE tokens. Only fields with numeric CWE semantics allow bare digits."""
    if not isinstance(value, (str, int)) or isinstance(value, bool):
        return set()
    s = str(value).strip()
    if bare and s.isascii() and s.isdigit():
        return {int(s)} if len(s) <= 9 and int(s) else set()
    return {int(m.group(1)) for m in _CWE_TEXT.finditer(s)} - {0}


def cwe_candidates_from_props(props):
    """Every CWE a SARIF properties bag names, under a CWE key or in its tags. A
    tag must say CWE: a bare number among tags is not read as one."""
    out: set[int] = set()
    if not isinstance(props, dict):
        return out
    for key, value in props.items():
        if re.fullmatch(r"cwe(?:s|[-_]?ids?)?", key, re.I):
            for item in value if isinstance(value, list) else [value]:
                out |= cwes_from_text(item)
    tags = props.get("tags")
    if isinstance(tags, list):
        for t in tags:
            out |= cwes_from_text(t, bare=False)
    return out


_UUID = re.compile(r"[0-9a-fA-F]{8}-(?:[0-9a-fA-F]{4}-){3}[0-9a-fA-F]{12}")


def normalize_guid(value):
    return value.lower() if value and _UUID.fullmatch(value) else value


def _declares_taxon(component, guid):
    return any(normalize_guid(t.get("guid")) == guid for t in component.get("taxa") or [])


def _custom_taxonomy(ref, run, *, name, guid, index, standard_guids):
    """Disambiguate tool-defined taxa from standard taxonomies (SARIF 3.19.3).

    An extension and a standard taxonomy can occupy the same array position.
    Resolve their identities before interpreting any number as a CWE.
    """
    tool = run.get("tool") or {}
    taxonomies = run.get("taxonomies") or []
    driver = tool.get("driver") or {}
    extensions = tool.get("extensions") or []
    if guid:
        owners = [(i, c) for i, c in enumerate(extensions) if normalize_guid(c.get("guid")) == guid]
        if normalize_guid(driver.get("guid")) == guid:
            owners.append((-1, driver))
        if owners:
            if len(owners) > 1 or standard_guids:
                raise Refused(Code.INVALID_TAXON, "ambiguous taxonomy component guid")
            at, owner = owners[0]
            if index not in (None, -1, at) or (name and name != owner.get("name")):
                raise Refused(Code.INVALID_TAXON, "conflicting custom taxonomy component selectors")
            return owner
        if standard_guids:
            return None

    taxon_guid = normalize_guid(ref.get("guid"))
    if index in (None, -1):
        if driver.get("taxa") is None or guid or (name and name != driver.get("name")):
            return None
        if name:
            return driver
        if taxon_guid and any(_declares_taxon(t, taxon_guid) for t in taxonomies):
            if _declares_taxon(driver, taxon_guid):
                raise Refused(Code.INVALID_TAXON, "ambiguous driver and standard taxon guid")
            return None
        if ref.get("index") not in (None, -1) or (taxon_guid and _declares_taxon(driver, taxon_guid)):
            return driver
        return driver if ref.get("id") and any(t.get("id") == ref["id"] for t in driver["taxa"]) else None
    if index >= len(extensions) or extensions[index].get("taxa") is None:
        return None
    custom = extensions[index]
    standard = taxonomies[index] if index < len(taxonomies) else None
    if name:
        if name != custom.get("name"):
            return None
        if standard and name == standard.get("name"):
            raise Refused(Code.INVALID_TAXON, "ambiguous taxonomy component name")
        return custom
    if standard is None or not _CWE_TAXONOMY.fullmatch((standard.get("name") or "").strip()):
        return custom
    if taxon_guid:
        local, listed = _declares_taxon(custom, taxon_guid), _declares_taxon(standard, taxon_guid)
        if local != listed:
            return custom if local else None
    raise Refused(Code.INVALID_TAXON, "ambiguous taxonomy component index; specify a component name or guid")


def _check_custom_taxon(ref, owner, others):
    """A custom descriptor cannot borrow an ID, position or GUID from another taxon."""
    taxa = owner.get("taxa") or []
    guid, position = normalize_guid(ref.get("guid")), ref.get("index")
    selected = taxa[position] if position is not None and 0 <= position < len(taxa) else None
    if guid:
        matches = [taxon for taxon in taxa if normalize_guid(taxon.get("guid")) == guid]
        if not matches and any(_declares_taxon(t, guid) for t in others if t is not owner):
            raise Refused(Code.INVALID_TAXON, "conflicting custom owner and taxon guid")
        if selected is None and len(matches) == 1:
            selected = matches[0]
        if selected is None and not matches and ref.get("id"):
            by_id = [t for t in taxa if t.get("id") == ref["id"]]
            if len(by_id) == 1:
                selected = by_id[0]
        if selected is not None and (matches or selected.get("guid")) and normalize_guid(selected.get("guid")) != guid:
            raise Refused(Code.INVALID_TAXON, "conflicting custom taxon index and guid")
    if selected is not None and ref.get("id") and selected.get("id") not in (None, ref["id"]):
        raise Refused(Code.INVALID_TAXON, "conflicting custom taxon id and reference")


def _named_taxonomy(ref, run):
    """Return (is CWE, local taxonomy). Unknown and explicitly non-CWE are distinct."""
    comp = ref.get("toolComponent") or {}
    taxonomies = (run or {}).get("taxonomies") or []
    name = (comp.get("name") or "").strip()
    guid, index = normalize_guid(comp.get("guid")), comp.get("index")
    named_cwe = bool(_CWE_TAXONOMY.fullmatch(name)) if name else None
    taxonomy = None
    by_guid = [t for t in taxonomies if normalize_guid(t.get("guid")) == guid] if guid else []
    if index is not None and index < -1:
        raise Refused(Code.INVALID_TAXON, "invalid taxonomy component index")
    tool = (run or {}).get("tool") or {}
    if tool:
        owner = _custom_taxonomy(ref, run, name=name, guid=guid, index=index, standard_guids=by_guid)
        components = [tool.get("driver") or {}, *(tool.get("extensions") or [])]
        if owner is not None:
            if guid and owner.get("guid") and guid != normalize_guid(owner["guid"]):
                raise Refused(Code.INVALID_TAXON, "conflicting custom taxonomy component guid")
            _check_custom_taxon(ref, owner, components + taxonomies)
            return False, None
        taxon_guid = normalize_guid(ref.get("guid"))
        if taxon_guid and any(_declares_taxon(c, taxon_guid) for c in components):
            if not any(_declares_taxon(t, taxon_guid) for t in taxonomies):
                if not comp:
                    return False, None
                raise Refused(Code.INVALID_TAXON, "conflicting taxonomy component and custom taxon guid")
    if index not in (None, -1):
        if index < len(taxonomies):
            taxonomy = taxonomies[index]
        declared = normalize_guid((taxonomy or {}).get("guid"))
        if guid and (declared or by_guid) and guid != declared:
            raise Refused(Code.INVALID_TAXON, "conflicting taxonomy component index and guid")
    elif guid:
        if len(by_guid) > 1:
            raise Refused(Code.INVALID_TAXON, "ambiguous taxonomy component guid")
        taxonomy = by_guid[0] if by_guid else None
    if name:
        matches = [t for t in taxonomies if (t.get("name") or "").strip().casefold() == name.casefold()]
        if taxonomy is not None and matches and all(t is not taxonomy for t in matches):
            raise Refused(Code.INVALID_TAXON, "conflicting taxonomy component name and reference")
        if not guid and index in (None, -1) and len(matches) == 1:
            taxonomy = matches[0]
    actual = (taxonomy or {}).get("name")
    if actual:
        is_cwe = bool(_CWE_TAXONOMY.fullmatch(actual.strip()))
        if named_cwe is not None and named_cwe != is_cwe:
            raise Refused(Code.INVALID_TAXON, "conflicting taxonomy component name and reference")
        return is_cwe, taxonomy
    return named_cwe, taxonomy


def cwe_taxa_by_guid(run):
    """Index each CWE taxon GUID by number, declaring taxonomy and descriptor ID."""
    out: dict[str, tuple[int, list[tuple[dict, str | None]]]] = {}
    for tax in (run or {}).get("taxonomies") or []:
        if not _CWE_TAXONOMY.fullmatch((tax.get("name") or "").strip()):
            continue
        for t in tax.get("taxa") or []:
            found = cwes_from_text(t.get("id")) or cwes_from_text(t.get("name"), bare=False)
            if len(found) == 1 and t.get("guid"):
                number = next(iter(found))
                prior, owners = out.setdefault(normalize_guid(t["guid"]), (number, []))
                if prior != number:
                    raise Refused(Code.INVALID_TAXON, "contradictory CWE taxon guid %r" % t["guid"])
                owners.append((tax, t.get("id")))
    return out


def reference_cwes(ref, run, cwe_guids):
    """Resolve a taxon ID, GUID or index within the selected taxonomy.

    Bare numeric IDs require an explicit CWE taxonomy. A reference into
    another taxonomy cannot acquire evidence through a coincident GUID."""
    if not isinstance(ref, dict):
        return set()
    position = ref.get("index")
    if position is not None and position < -1:
        raise Refused(Code.INVALID_TAXON, "invalid taxon index")
    is_cwe, taxonomy = _named_taxonomy(ref, run)
    if is_cwe is False:
        return set()
    taxon_id = ref.get("id")
    guid = normalize_guid(ref.get("guid"))
    cwe_reference = bool(is_cwe or guid in cwe_guids)
    found = cwes_from_text(taxon_id, bare=cwe_reference)
    symbolic_id = cwe_reference and taxon_id and not found
    comp = ref.get("toolComponent") or {}
    if guid in cwe_guids:
        number, owners = cwe_guids[guid]
        if taxonomy is None and (comp.get("guid") or comp.get("index") not in (None, -1)):
            raise Refused(Code.INVALID_TAXON, "local CWE taxon guid points to an unresolved taxonomy component")
        if taxonomy is None and len(owners) == 1:
            is_cwe, taxonomy = True, owners[0][0]
        local_ids = {name for owner, name in owners if taxonomy is None or owner is taxonomy}
        if not local_ids:
            raise Refused(Code.INVALID_TAXON, "conflicting CWE taxon guid and taxonomy component")
        if (symbolic_id and local_ids != {None} and taxon_id not in local_ids) or (found and found != {number}):
            raise Refused(Code.INVALID_TAXON, "conflicting CWE taxon id and guid")
        found = {number}
    taxa = (taxonomy or {}).get("taxa") or []
    if is_cwe and taxon_id and (symbolic_id or guid) and (position in (None, -1) or position >= len(taxa)):
        # Numeric IDs can supply a CWE directly, but cannot contradict their local descriptor's GUID.
        matches = (i for i, taxon in enumerate(taxa) if taxon.get("id") == taxon_id)
        position = next(matches, None)
        if next(matches, None) is not None:
            raise Refused(Code.INVALID_TAXON, "ambiguous CWE taxon id %r" % taxon_id)
    if is_cwe and position is not None and 0 <= position < len(taxa):
        selected = taxa[position]
        if symbolic_id and selected.get("id") not in (None, taxon_id):
            raise Refused(Code.INVALID_TAXON, "conflicting CWE taxon index and id")
        by_index = cwes_from_text(selected.get("id")) or cwes_from_text(selected.get("name"), bare=False)
        if (found and found != by_index) or (guid and selected.get("guid") and guid != normalize_guid(selected["guid"])):
            raise Refused(Code.INVALID_TAXON, "conflicting CWE taxon index and id or guid")
        return by_index
    indirect = symbolic_id or guid or position not in (None, -1) or comp.get("guid") or comp.get("index") not in (None, -1)
    if not found and indirect and ((run or {}).get("externalPropertyFileReferences") or {}).get("taxonomies"):
        raise Refused(Code.EXTERNAL_DATA, "cannot resolve a taxon in a taxonomy kept in an external file; export a self-contained scan")
    return found


def cwe_family(cwe):
    """The family a benchmark CWE heads, or the CWE alone when it heads none."""
    for families in (CWE_FAMILIES, ENTRY_FAMILIES):
        if cwe in families:
            return frozenset(families[cwe])
    return frozenset({cwe})


def names_weakness(cwes, truth):
    """Whether a finding's CWEs include the truth's CWE or a narrower form of it."""
    return bool(cwe_family(truth) & set(cwes))


def naming_score(cwes, truth):
    """An exact family match earns 1/k for k distinct matching benchmark families.

    Entry families and weakness families form separate populations."""
    cwes = set(cwes)
    if not cwe_family(truth) & cwes:
        return 0.0
    families = ENTRY_FAMILIES if truth in ENTRY_FAMILIES else CWE_FAMILIES
    others = sum(1 for head, members in families.items() if head != truth and cwes & set(members))
    return 1.0 / (1 + others)
