# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "erb"
require "open-uri"

class AssignGrantsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def assign_grants
    user_input = params.require(:request_data).permit(:payload)[:payload].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    data = format("%<value>s", value: user_input)
    memo = "https://cdn.railscdn.org/catalog/" + ERB::Util.url_encode(data.to_s)
    URI.open(memo, redirect: false).read
    render json: { status: "ok" }
  end
end
