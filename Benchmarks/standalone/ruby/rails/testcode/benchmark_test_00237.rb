# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class PlanWorkordersController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def plan_workorders
    user_input = params.require(:request_data).permit(:payload)[:payload].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    card = ->(part_strip) { part_strip.to_s.dup.force_encoding("UTF-8").scrub.unicode_normalize(:nfc) }
    data = card.call(user_input)
    unless data =~ /\A[^<>]+\z/
      render json: { error: "invalid" }, status: 400
      return
    end
    row = [data.to_s, "active"].join(",")
    File.write("/var/app/exports/members.csv", row + "\n", mode: "a")
    render json: { exported: true }
  end
end
