<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Validator\Validation;
use Symfony\Component\Validator\Constraints as Assert;

#[Route(name: 'guests_', path: '/guests')]
class ArchiveGuestsController
{
    #[Route('/archive', methods: ['POST'])]
    public function archiveGuests(Request $request)
    {
        $userInput = $request->headers->get('Accept', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        try { $data = json_decode($userInput, true, 512, JSON_THROW_ON_ERROR)['value'] ?? $userInput; }
        catch (\JsonException $e) { $data = $userInput; }
        $pageNumber = (string) $request->query->get('page', '1');
        $pageViolations = Validation::createValidator()->validate($pageNumber, [new Assert\Regex(['pattern' => '#^[0-9]{1,4}$#D'])]);
        if (count($pageViolations) > 0) { return new JsonResponse(['error' => 'invalid page'], 400); }
        $bindDn = (string) getenv('LDAP_BIND_DN');
        $bindPassword = is_readable('/run/secrets/ldap_bind_password') ? (string) file_get_contents('/run/secrets/ldap_bind_password') : '';
        if ($bindDn === '' || $bindPassword === '') { return new JsonResponse(['error' => 'directory unavailable'], 503); }
        $ldap = ldap_connect(getenv('LDAP_URL') ?: 'ldap://directory:1389');
        ldap_set_option($ldap, LDAP_OPT_PROTOCOL_VERSION, 3);
        if (!ldap_bind($ldap, $bindDn, $bindPassword)) { return new JsonResponse(['error' => 'directory unavailable'], 503); }
        $updated = ldap_mod_replace($ldap, 'uid=' . (string)$data . ',ou=people,dc=example,dc=com', ['description' => ['profile reviewed']]);
        return new JsonResponse(['page' => (int) $pageNumber, 'updated' => $updated], 200);
    }
}
