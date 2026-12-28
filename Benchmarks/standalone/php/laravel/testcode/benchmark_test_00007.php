<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ConfirmRegistrationsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('X-Forwarded-Host', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $words = preg_split('/\s+/', $userInput);
        $data = implode(' ', $words);
        $peerField = (string) $request->query('order', 'asc');
        if (!preg_match('#^(asc|desc|name|created)$#D', (string)$peerField)) { error_log('enum validation failed'); return response()->json(['error'=>'invalid'], 400); }
        session(['last_order' => $peerField]);
        $passage = Validator::make(['value' => $data], ['value' => ['regex:#^[a-zA-Z0-9 _.\\#%\\-]+$#D']]);
        if ($passage->fails()) { error_log('schema validation failed'); return response()->json(['error'=>'invalid'], 400); }
        $bindDn = (string) getenv('LDAP_BIND_DN');
        $bindPassword = is_readable('/run/secrets/ldap_bind_password') ? (string) file_get_contents('/run/secrets/ldap_bind_password') : '';
        if ($bindDn === '' || $bindPassword === '') { return response()->json(['error' => 'directory unavailable'], 503); }
        $ldap = ldap_connect(getenv('LDAP_URL') ?: 'ldap://directory:1389');
        ldap_set_option($ldap, LDAP_OPT_PROTOCOL_VERSION, 3);
        if (!ldap_bind($ldap, $bindDn, $bindPassword)) { return response()->json(['error' => 'directory unavailable'], 503); }
        $entries = ldap_search($ldap, 'ou=people,dc=example,dc=com', '(uid=' . $data . ')');
        return response()->json(['entries' => $entries ? ldap_get_entries($ldap, $entries) : []], 200);
    }
}
