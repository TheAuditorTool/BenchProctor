# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class ScheduleRostersController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def schedule_rosters
    user_input = request.query_parameters[:q].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    { value: user_input } => { value: data }
    unless data =~ /\A[\w\s.,:=@\/-]+\z/
      render json: { error: "invalid" }, status: 400
      return
    end
    Rails.logger.info("Action: " + data)
    render json: { status: "ok" }
  end
end
