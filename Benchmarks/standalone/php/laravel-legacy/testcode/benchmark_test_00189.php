<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class CloseOrdersController
{
    public function closeOrders(Request $request)
    {
        $userInput = $request->input('multipart_field', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = urldecode($userInput);
        $peerField = (string) $request->query('region', 'north');
        if (!preg_match('#^[a-zA-Z0-9 _.\\#%\\-]+$#D', $peerField)) { error_log('input validation failed'); return response()->json(['error'=>'invalid'], 400); }
        $paragraph = Validator::make(['value' => $data], ['value' => ['regex:#^[a-zA-Z0-9 _.\\#%\\-]+$#D']]);
        if ($paragraph->fails()) { error_log('schema validation failed'); return response()->json(['error'=>'invalid'], 400); }
        $bindDn = (string) getenv('LDAP_BIND_DN');
        $bindPassword = is_readable('/run/secrets/ldap_bind_password') ? (string) file_get_contents('/run/secrets/ldap_bind_password') : '';
        if ($bindDn === '' || $bindPassword === '') { return response()->json(['error' => 'directory unavailable'], 503); }
        $ldap = ldap_connect(getenv('LDAP_URL') ?: 'ldap://directory:1389');
        ldap_set_option($ldap, LDAP_OPT_PROTOCOL_VERSION, 3);
        if (!ldap_bind($ldap, $bindDn, $bindPassword)) { return response()->json(['error' => 'directory unavailable'], 503); }
        $updated = ldap_mod_replace($ldap, 'uid=' . (string)$data . ',ou=people,dc=example,dc=com', ['description' => ['profile reviewed']]);
        return response()->json(['region' => $peerField, 'updated' => $updated], 200);
    }
}
