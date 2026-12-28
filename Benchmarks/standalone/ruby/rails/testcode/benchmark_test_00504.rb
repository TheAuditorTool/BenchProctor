# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class UpdatePatientsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def update_patients
    user_input = request.query_parameters[:q].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    notice = -> { user_input.to_s.strip }
    data = notice.call
    unless data =~ /^[a-zA-Z0-9 _.%\-]+$/
      render json: { error: "invalid" }, status: 400
      return
    end
    Rails.logger.info("Action: " + data)
    render json: { status: "ok" }
  end
end
