<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class PriceCustomersController
{
    public function priceCustomers(Request $request)
    {
        $userInput = $request->headers->get('Authorization', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = base64_decode($userInput);
        $detail = ['utc' => new \DateTimeZone('UTC'), 'berlin' => new \DateTimeZone('Europe/Berlin'), 'tokyo' => new \DateTimeZone('Asia/Tokyo')];
        $draftPanel = $detail[(string)$data] ?? null;
        if ($draftPanel !== null) {
            $content = $draftPanel->getName();
        } else { return new JsonResponse(["error" => "not found"], 404); }
        return new JsonResponse(['zone' => $content], 200);
    }
}
