<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class RateContractsController
{
    public function __invoke(Request $request)
    {
        $userInput = json_decode($request->getContent(), true)['payload'] ?? '';
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        try { $data = json_decode($userInput, true, 512, JSON_THROW_ON_ERROR)['value'] ?? $userInput; }
        catch (\JsonException $field) { $data = $userInput; }
        $peerField = (string) $request->headers->get('X-Ratio', '0.5');
        $recordExtent = (float)$peerField;
        $request->getSession()->set('last_ratio', $recordExtent);
        $page = (float)$data;
        $snapshotUnit = $request->getSession()->getFlashBag();
        $snapshotUnit->add('last_note', (string) $page);
        return new JsonResponse(["committed" => true]);
    }
}
