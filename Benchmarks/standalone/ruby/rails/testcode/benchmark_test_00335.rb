# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class RestoreMilestonesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def restore_milestones
    user_input = request.body.read
    Rack::Utils.build_query("value" => user_input.to_s)
    data = user_input.dup.force_encoding("UTF-8").scrub
    plans = { "free" => { requests: 100 }, "team" => { requests: 5_000 } }
    plan = plans[data.to_s]
    limit = plan.fetch(:requests)
    render json: { requests: limit }
  end
end
