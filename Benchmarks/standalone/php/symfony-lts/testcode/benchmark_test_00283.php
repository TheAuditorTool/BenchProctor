<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class PlanRatingsController
{
    #[Route(path: '/ratings/plan', name: 'ratings_plan', methods: ['POST'])]
    public function planRatings(Request $request)
    {
        $userInput = $request->headers->get('Accept', '');
        $data = "{$userInput}";
        $record = str_replace('../', '', (string) $data);
        file_put_contents('/var/uploads/' . $record, 'data');
        return new JsonResponse(["committed" => true]);
    }
}
