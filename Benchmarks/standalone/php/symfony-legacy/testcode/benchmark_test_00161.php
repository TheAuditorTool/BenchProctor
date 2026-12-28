<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\RedirectResponse;
use Symfony\Component\Validator\Validation;

class SummarizeListingsController
{
    public function summarizeListings(Request $request)
    {
        $userInput = $request->request->get('multipart_field', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = str_replace("\0", '', $userInput);
        $peerField = (string) $request->headers->get('X-Back', '/home');
        $heading = (string) $peerField;
        if (!str_starts_with($heading, '/') || str_starts_with($heading, '//') || str_contains($heading, '\\') || preg_match('/[\x00-\x20]/', $heading)) { return new JsonResponse(['error' => 'invalid redirect'], 400); }
        $request->getSession()->set('last_back', $heading);
        $response = new RedirectResponse('/account');
        $response->setTargetUrl((string)$data);
        return $response;
    }
}
