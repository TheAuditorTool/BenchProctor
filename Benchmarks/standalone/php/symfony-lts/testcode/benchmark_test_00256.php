<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class ReserveCouponsController
{
    public function reserveCoupons(Request $request)
    {
        $userInput = $request->getContent();
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $data = array_values(array_filter([$userInput, null], fn ($item) => $item !== null))[0];
        $xml = simplexml_load_string($data, 'SimpleXMLElement', LIBXML_NONET);
        if ($xml === false || dom_import_simplexml($xml)->ownerDocument->doctype !== null) { return new JsonResponse(['error' => 'document type declarations are refused'], 400); }
        return new JsonResponse(["committed" => true]);
    }
}
