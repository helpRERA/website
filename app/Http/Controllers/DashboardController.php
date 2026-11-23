<?php

namespace App\Http\Controllers;

use App\Services\Agent\ExpiredAgentsList;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{

    public function __construct()
    {
        $this->middleware('auth');
    }

    public function dashboard(): Response
    {
        return Inertia::render('Dashboard/Dashboard');
    }

    public function expiredAgents(Request $request, ExpiredAgentsList $expiredAgentsList): Response
    {
        $validated = $request->validate([
            'agent_name' => ['nullable', 'string', 'max:255'],
            'page' => ['nullable', 'integer', 'min:1'],
        ]);

        return Inertia::render('AgentList/ExpiredAgentsPage', [
            'expiredAgents' => $expiredAgentsList->getAgents($validated['agent_name'] ?? null),
            'oldAgentName' => $validated['agent_name'] ?? '',
        ]);
    }
}
