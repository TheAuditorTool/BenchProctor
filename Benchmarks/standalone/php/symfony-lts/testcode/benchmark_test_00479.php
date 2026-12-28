<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Validator\Validation;

#[Route(name: 'registrations_', path: '/registrations')]
class CreateRegistrationsController
{
    #[Route('/create', methods: ['POST'])]
    public function createRegistrations(Request $request)
    {
        $userInput = $request->headers->get('Origin', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = "{$userInput}";
        $peerField = (string) $request->headers->get('X-Logo', 'https://cdn.shopcdn.io/logo.png');
        $listing = parse_url((string) $peerField) ?: [];
        $cellPanel = strtolower($listing['scheme'] ?? '');
        $text = sprintf('%s://%s:%d', $cellPanel, $listing['host'] ?? '', $listing['port'] ?? ($cellPanel === 'https' ? 443 : 80));
        if (isset($listing['user']) || isset($listing['pass']) || preg_match('/[\x00-\x20\x7f\\\\]/', (string) $peerField) || !preg_match('#^(https://(api\\.corp\\.lan|cdn\\.shopcdn\\.io):443|http://(api\\.corp\\.lan|cdn\\.shopcdn\\.io):80)$#D', $text)) { return new JsonResponse(['error' => 'forbidden host'], 403); }
        $snapshot = new \GuzzleHttp\Client(['base_uri' => (string)$data, 'timeout' => 10, 'allow_redirects' => false]);
        $status = $snapshot->get('v1/status')->getStatusCode();
        return new JsonResponse(['logo' => $peerField, 'status' => $status], 200);
    }
}
