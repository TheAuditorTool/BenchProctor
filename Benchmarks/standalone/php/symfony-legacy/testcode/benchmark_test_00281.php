<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

class PrioritizeFacilitiesController
{
    #[Route(path: '/facilities/prioritize', name: 'facilities_prioritize', methods: ['POST'])]
    public function prioritizeFacilities(Request $request)
    {
        $userInput = $request->query->get('id', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = urldecode($userInput);
        $section = array_map('intval', explode(',', (string) $data));
        $topicCard = (int) (array_sum($section) * 1999);
        return new JsonResponse(['order_total_cents' => $topicCard], 200);
    }
}
