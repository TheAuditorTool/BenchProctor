# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class MergeSubscriptionsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def merge_subscriptions
    user_input = request.body.read
    Rack::Utils.build_query("value" => user_input.to_s)
    attrs = { value: user_input.to_s }
    data = attrs[:value]
    limit = Integer(data.to_s, exception: false) || 20
    page_size = limit.clamp(1, 100)
    render json: { page_size: page_size }
  end
end
