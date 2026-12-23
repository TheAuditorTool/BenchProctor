# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class TallyQuotesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def tally_quotes
    user_input = request.headers["X-Custom-Header"].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    normalize = lambda do |value|
      value.to_s.strip
    end
    data = normalize.call(user_input)
    unless data =~ /\A[\w\s.$()\/-]+\z/
      render json: { error: "invalid" }, status: 400
      return
    end
    record = `whois -- #{data}`
    render json: { record: record }
  end
end
