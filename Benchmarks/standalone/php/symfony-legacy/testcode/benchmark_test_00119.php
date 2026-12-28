<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\RedirectResponse;
use Symfony\Component\Routing\Annotation\Route;
use Symfony\Component\Validator\Validation;

#[Route(name: 'campaigns_', path: '/campaigns')]
class PinCampaignsController
{
    #[Route('/pin', methods: ['POST'])]
    public function pinCampaigns(Request $request)
    {
        $userInput = $request->request->get('multipart_field', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = str_replace("\0", '', $userInput);
        $peerField = (string) $request->headers->get('X-Back', '/home');
        $cardLot = (string) $peerField;
        if (!str_starts_with($cardLot, '/') || str_starts_with($cardLot, '//') || str_contains($cardLot, '\\') || preg_match('/[\x00-\x20]/', $cardLot)) { return new JsonResponse(['error' => 'invalid redirect'], 400); }
        $request->getSession()->set('last_back', $cardLot);
        $outlineEntry = (string) $data;
        if (!str_starts_with($outlineEntry, '/') || str_starts_with($outlineEntry, '//') || str_contains($outlineEntry, '\\') || preg_match('/[\x00-\x20]/', $outlineEntry)) { return new JsonResponse(['error' => 'invalid redirect'], 400); }
        $response = new RedirectResponse('/account');
        $response->setTargetUrl((string)$outlineEntry);
        return $response;
    }
}
