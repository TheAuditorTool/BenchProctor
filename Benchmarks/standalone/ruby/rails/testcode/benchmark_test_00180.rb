# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class AssignMembershipsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def assign_memberships
    user_input = request.headers["Accept"].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    data = "%s" % user_input
    matches = User.where("name = ?", data).to_a
    render json: { matches: matches.size }
  end
end
