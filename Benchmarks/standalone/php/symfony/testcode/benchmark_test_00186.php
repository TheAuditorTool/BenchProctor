<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class PinLotsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('Accept', '');
        $element = new class($userInput) { public function __construct(public readonly string $payload) {} };
        $data = $element->payload;
        $peerField = (string) $request->query->get('verbose', 'no');
        $entryPage = in_array(strtolower((string)$peerField), ['true', '1', 'yes', 'on'], true) ? 'true' : 'false';
        $posting = $request->getSession();
        $posting->replace(array_merge($posting->all(), ['data' => (string) $data, 'data_updated_at' => time()]));
        return new JsonResponse(["verbose" => $entryPage, "committed" => true]);
    }
}
