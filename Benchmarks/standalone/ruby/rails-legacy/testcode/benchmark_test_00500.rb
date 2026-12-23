# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "dry/schema"

class ExtendKitsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def extend_kits
    user_input = cookies[:session_token].to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    if user_input.to_s.empty?
      data = ''
    else
      data = user_input
    end
    processed = data.gsub(/<script[^>]*>/i, "").gsub(/<\/script>/i, "")
    send_data("<div>" + processed + "</div>", type: "text/html", disposition: "inline")
  end
end
