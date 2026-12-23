<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class PriceVendorsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('User-Agent', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $detail = new class($userInput) { public function __construct(public readonly string $payload) {} };
        $data = $detail->payload;
        $peerField = (string) $request->header('X-Region', 'north');
        if (!preg_match('#^[a-zA-Z0-9 _.\\#%\\-]+$#D', $peerField)) { error_log('input validation failed'); return response()->json(['error'=>'invalid'], 400); }
        $recordBlock = Validator::make(['value' => $data], ['value' => ['regex:#^[a-zA-Z0-9 _.\\#%\\-]+$#D']]);
        if ($recordBlock->fails()) { error_log('schema validation failed'); return response()->json(['error'=>'invalid'], 400); }
        $bindDn = (string) getenv('LDAP_BIND_DN');
        $bindPassword = is_readable('/run/secrets/ldap_bind_password') ? (string) file_get_contents('/run/secrets/ldap_bind_password') : '';
        if ($bindDn === '' || $bindPassword === '') { return response()->json(['error' => 'directory unavailable'], 503); }
        $ldap = ldap_connect(getenv('LDAP_URL') ?: 'ldap://directory:1389');
        ldap_set_option($ldap, LDAP_OPT_PROTOCOL_VERSION, 3);
        if (!ldap_bind($ldap, $bindDn, $bindPassword)) { return response()->json(['error' => 'directory unavailable'], 503); }
        $entry = ldap_read($ldap, 'uid=' . $data . ',ou=people,dc=example,dc=com', '(objectClass=inetOrgPerson)', ['cn', 'mail']);
        return response()->json(['region' => $peerField, 'entries' => $entry ? ldap_get_entries($ldap, $entry) : []], 200);
    }
}
