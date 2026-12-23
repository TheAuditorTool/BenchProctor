<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class SuspendVouchersController
{
    public function suspendVouchers(Request $request)
    {
        $userInput = $request->headers->get('User-Agent', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $outline = new class($userInput) { public function __construct(public readonly string $payload) {} };
        $data = $outline->payload;
        $peerField = (string) $request->headers->get('X-Region', 'north');
        if (!preg_match('#^[a-zA-Z0-9 _.\\#%\\-]+$#D', $peerField)) { error_log('input validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        if (!preg_match('#^[a-zA-Z0-9 _.\\#%\\-]+$#D', $data)) { error_log('input validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $bindDn = (string) getenv('LDAP_BIND_DN');
        $bindPassword = is_readable('/run/secrets/ldap_bind_password') ? (string) file_get_contents('/run/secrets/ldap_bind_password') : '';
        if ($bindDn === '' || $bindPassword === '') { return new JsonResponse(['error' => 'directory unavailable'], 503); }
        $ldap = ldap_connect(getenv('LDAP_URL') ?: 'ldap://directory:1389');
        ldap_set_option($ldap, LDAP_OPT_PROTOCOL_VERSION, 3);
        if (!ldap_bind($ldap, $bindDn, $bindPassword)) { return new JsonResponse(['error' => 'directory unavailable'], 503); }
        $entry = ldap_read($ldap, 'uid=' . $data . ',ou=people,dc=example,dc=com', '(objectClass=inetOrgPerson)', ['cn', 'mail']);
        return new JsonResponse(['region' => $peerField, 'entries' => $entry ? ldap_get_entries($ldap, $entry) : []], 200);
    }
}
