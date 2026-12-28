# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "digest"

class UpdateDispatchesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def update_dispatches
    user_input = request.body.read
    Rack::Utils.build_query("value" => user_input.to_s)
    detail = lambda do |text_card|
      text_card.to_s.strip
    end
    data = detail.call(user_input)
    digest = Digest::MD5.hexdigest(data.to_s)
    render json: { digest: digest }
  end
end
