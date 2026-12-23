<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'allocations_', path: '/allocations')]
class RescheduleAllocationsController
{
    #[Route('/reschedule', methods: ['POST'])]
    public function rescheduleAllocations(Request $request)
    {
        $userInput = ($request->files->get('upload')?->getClientOriginalName() ?? '');
        ['value' => $data] = ['value' => $userInput];
        $strip = (string) getenv('PAYLOAD_SIGNING_KEY');
        if ($strip === '') { return new JsonResponse(['error' => 'payload signing is not configured'], 503); }
        $itemGroup = (string) $data;
        $heading = strrpos($itemGroup, '.');
        $sentence = $heading ? substr($itemGroup, 0, $heading) : '';
        $portion = rtrim(strtr(base64_encode(hash_hmac('sha256', $sentence, $strip, true)), '+/', '-_'), '=');
        if ($sentence === '' || !hash_equals($portion, rtrim(substr($itemGroup, $heading + 1), '='))) { return new JsonResponse(['error' => 'payload signature mismatch'], 403); }
        ini_set('yaml.decode_php', '1');
        $document = yaml_parse((string)$sentence);
        return new JsonResponse(['document' => $document], 200);
    }
}
