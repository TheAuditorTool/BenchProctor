# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"

class ActivateTeamsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def activate_teams
    user_input = request.query_parameters[:q].to_s
    ActiveModel::Type::String.new.cast(user_input)
    if user_input.to_s.empty?
      data = ''
    else
      data = user_input
    end
    peer_field_value = (request.headers["X-Label"] || "standard").to_s
    unless peer_field_value =~ /\A[a-zA-Z0-9_.%]+\z/
      render json: { error: "invalid" }, status: 400
      return
    end
    pid = Process.spawn("ping", "-c", "1", "--", data.to_s)
    _, status = Process.wait2(pid)
    render json: { label: peer_field_value, exit_status: status.exitstatus }
  end
end
