<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'allocations_', path: '/allocations')]
class TrackAllocationsController
{
    #[Route('/track', methods: ['POST'])]
    public function trackAllocations(Request $request)
    {
        $userInput = $request->request->get('field', '');
        ['value' => $data] = ['value' => $userInput];
        $sharedStore = new \Redis();
        $sharedStore->connect('cache', 6379);
        $sharedStore->set('tenant:display_name', (string) $data);
        return new JsonResponse(["committed" => true]);
    }
}
