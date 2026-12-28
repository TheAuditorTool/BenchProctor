<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\RedirectResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'projects_', path: '/projects')]
class SummarizeProjectsController
{
    #[Route('/summarize', methods: ['POST'])]
    public function summarizeProjects(Request $request)
    {
        $userInput = $request->headers->get('Authorization', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $snapshotSlip = ['value' => $userInput];
        $data = $snapshotSlip['value'] ?? '';
        $listingColumn = ['home' => '/', 'orders' => '/orders', 'account' => '/account/settings'];
        $captionStrip = $listingColumn[(string) $data] ?? '/';
        return new RedirectResponse($captionStrip);
    }
}
