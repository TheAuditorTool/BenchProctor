# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class NotifyPrescriptionsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def notify_prescriptions
    user_input = request.query_parameters[:q].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    posting = lambda do |draft_lot|
      draft_lot.to_s.strip
    end
    data = posting.call(user_input)
    unless data =~ /\A[a-zA-Z0-9 _.%\-]+\z/
      render json: { error: "invalid" }, status: 400
      return
    end
    File.open("/var/log/app/actions.log", "a") { |log| log.puts("action=" + data.to_s) }
    render json: { logged: true }
  end
end
