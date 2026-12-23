<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Validator\Validation;
use Symfony\Component\Validator\Constraints as Assert;

class TrackClaimsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('X-Forwarded-Host', '');
        $peerField = (string) $request->query->get('sort', 'name');
        if (!preg_match('#^(asc|desc|name|created)$#D', (string)$peerField)) { error_log('enum validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $outline = Validation::createValidator()->validate($userInput, [new Assert\Regex(pattern: '#^[a-zA-Z0-9 _.\\-]+$#D')]);
        if (count($outline) > 0) { error_log('schema validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $listingLeaf = new \Redis();
        $listingLeaf->connect('cache', 6379);
        $listingLeaf->set('tenant:display_name', (string) $userInput);
        return new JsonResponse(["sort" => $peerField, "committed" => true]);
    }
}
