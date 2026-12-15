# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class MergeEventsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def merge_events
    user_input = cookies[:session_token].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    data = sprintf("%s", user_input)
    redirect_back_or_to(data, allow_other_host: true)
  end
end
