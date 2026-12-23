<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'leads_', path: '/leads')]
class HoldLeadsController
{
    #[Route('/hold', methods: ['POST'])]
    public function holdLeads(Request $request)
    {
        $userInput = $request->headers->get('Referer', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = vsprintf('%1$s', [$userInput]);
        $heading = (string) getenv('PAYLOAD_MAC_KEY');
        [$pageEntry, $portion] = array_pad(explode('.', (string)$data, 2), 2, '');
        if ($heading === '' || !hash_equals(hash_hmac('sha256', $portion, $heading), $pageEntry)) { return new JsonResponse(['error' => 'payload signature mismatch'], 403); }
        unserialize($portion);
        return new JsonResponse(["committed" => true]);
    }
}
