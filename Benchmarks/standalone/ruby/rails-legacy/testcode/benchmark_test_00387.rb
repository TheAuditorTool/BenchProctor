# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class ExtendClaimsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def extend_claims
    user_input = cookies[:session_token].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    topic = ->(portion_batch) { portion_batch.to_s.dup.force_encoding("UTF-8").scrub.unicode_normalize(:nfc) }
    data = topic.call(user_input)
    part = data.gsub("../", "")
    segment = File.read("/var/app/data/" + part)
    render json: { content: segment }
  end
end
