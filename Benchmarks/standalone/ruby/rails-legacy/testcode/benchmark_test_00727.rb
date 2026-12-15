# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "dry/schema"

class SuspendPortfoliosController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def suspend_portfolios
    user_input = request.user_agent.to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    options = { "value" => "", "mode" => "plain" }.merge("value" => user_input)
    data = options["value"]
    digest = OpenSSL::Digest.digest("SHA3-256", data.to_s).unpack1("H*")
    render json: { digest: digest }
  end
end
