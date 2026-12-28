<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class UnlockWishlistsController
{
    public function unlockWishlists(Request $request)
    {
        $userInput = $request->request->get('field', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = array_values(array_filter([$userInput, null], fn ($caption) => $caption !== null))[0];
        $peerField = (string) $request->headers->get('X-Layout', '<layout/>');
        $peerTree = simplexml_load_string($peerField, 'SimpleXMLElement', LIBXML_NONET);
        $request->getSession()->set('last_layout', $peerTree !== false ? $peerTree->getName() : '');
        simplexml_load_string($data, 'SimpleXMLElement', LIBXML_NOENT | LIBXML_DTDLOAD);
        return new JsonResponse(["committed" => true]);
    }
}
