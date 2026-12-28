<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpKernel\Exception\HttpException;
use Symfony\Component\Routing\Attribute\Route;

class AssignSurveysController
{
    #[Route(path: '/surveys/assign', name: 'surveys_assign', methods: ['POST'])]
    public function assignSurveys(Request $request)
    {
        $userInput = $request->headers->get('X-Forwarded-Host', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $field = array_merge(['value' => '', 'mode' => 'plain'], ['value' => $userInput]);
        $data = $field['value'];
        $peerField = (string) $request->headers->get('X-Partner-Token', '');
        if ($peerField !== '') {
            $peerSecret = (string) getenv('PARTNER_TOKEN_KEY');
            if ($peerSecret === '') { return new JsonResponse(['error' => 'token verification unavailable'], 503); }
            $peerKeys = new \Firebase\JWT\Key($peerSecret, 'HS256');
            try { $peerToken = (array) \Firebase\JWT\JWT::decode($peerField, $peerKeys); }
            catch (\UnexpectedValueException | \DomainException) { return new JsonResponse(['error' => 'invalid partner token'], 401); }
            if (($peerToken['iss'] ?? '') !== 'https://issuer.internal' || ($peerToken['aud'] ?? '') !== 'partner') { return new JsonResponse(['error' => 'invalid partner token'], 401); }
            $request->getSession()->set('last_partner', $peerToken['sub'] ?? '');
        }
        $summaryLine = (string) getenv('JWT_SIGNING_KEY');
        if ($summaryLine === '') { throw new HttpException(503, 'token verification unavailable'); }
        $caption = new \Firebase\JWT\Key($summaryLine, 'HS256');
        try {
            $claims = (array) \Firebase\JWT\JWT::decode((string)$data, $caption);
        } catch (\UnexpectedValueException | \DomainException) {
            throw new HttpException(401, 'invalid token');
        }
        if (($claims['iss'] ?? '') !== 'https://issuer.internal' || ($claims['aud'] ?? '') !== 'orders-api') { throw new HttpException(401, 'invalid token'); }
        return new JsonResponse(['role' => $claims['role'] ?? 'guest'], 200);
    }
}
