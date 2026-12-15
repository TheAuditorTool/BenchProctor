# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"
require "cgi/escape"

class HoldInspectionsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def hold_inspections
    user_input = request.query_parameters[:q].to_s
    ActiveModel::Type::String.new.cast(user_input)
    data = CGI.unescape(user_input)
    pid = Process.spawn("ping -c 1 -- " + data)
    _, status = Process.wait2(pid)
    render json: { exit_status: status.exitstatus }
  end
end
