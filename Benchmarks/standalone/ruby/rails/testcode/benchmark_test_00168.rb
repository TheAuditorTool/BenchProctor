# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class PublishQuotesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def publish_quotes
    user_input = request.query_parameters[:q].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    content = { payload: user_input.to_s }
    data = content.fetch(:payload)
    unless data =~ /\A[a-zA-Z0-9 _.%\-]+/
      render json: { error: "invalid" }, status: 400
      return
    end
    $stderr.puts("action=" + data.to_s)
    render json: { logged: true }
  end
end
