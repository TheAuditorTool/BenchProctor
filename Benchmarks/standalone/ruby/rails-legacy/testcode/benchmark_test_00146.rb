# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class TallyAgreementsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def tally_agreements
    user_input = (params[:variables] || {})[:input].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    options = { "value" => "", "mode" => "plain" }.merge("value" => user_input)
    data = options["value"]
    unless data =~ /\A(asc|desc|name|created)\z/
      render json: { error: "invalid" }, status: 400
      return
    end
    processed = data
    File.open("/var/log/app/actions.log", "a") { |log| log.puts("action=" + processed.to_s) }
    render json: { logged: true }
  end
end
