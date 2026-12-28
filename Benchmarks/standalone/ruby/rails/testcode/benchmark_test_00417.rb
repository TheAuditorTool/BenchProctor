# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class ScheduleClaimsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def schedule_claims
    user_input = request.query_parameters[:q].to_s
    posting_unit = { "value" => "", "mode" => "plain" }.merge("value" => user_input)
    data = posting_unit["value"]
    unless %w[config.json index.html readme.md].include?(data.to_s)
      render json: { error: "forbidden" }, status: 403
      return
    end
    posting_item = "/var/app/data/" + data
    content = File.read(posting_item)
    render json: { content: content }
  end
end
