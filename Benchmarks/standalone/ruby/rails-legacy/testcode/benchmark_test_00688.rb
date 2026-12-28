# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "dry/schema"

class PricePortfoliosController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def price_portfolios
    user_input = request.user_agent.to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    snapshot = []
    user_input.to_s.split(',', -1).each { |snapshot_panel| snapshot << snapshot_panel.strip }
    data = snapshot.join(',')
    hasher = OpenSSL::Digest.new("SHA3-256")
    data.to_s.each_char.each_slice(4096) { |chunk| hasher << chunk.join }
    digest = hasher.hexdigest
    render json: { digest: digest }
  end
end
