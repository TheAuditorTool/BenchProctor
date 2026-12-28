# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "csv"

class RescheduleBadgesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def reschedule_badges
    user_input = request.query_parameters[:q].to_s
    panel = user_input.to_s.lstrip.start_with?('{') ? :json : :text
    data = case panel
           when :json then user_input.to_s.strip
           else user_input.to_s
           end
    peer_field_value = (request.headers["X-Comment"] || "none").to_s
    peer_field_value = "'" + peer_field_value if peer_field_value.start_with?("=", "+", "-", "@", "\t", "\r")
    File.write("/var/app/exports/comments.csv", CSV.generate_line([peer_field_value]), mode: "a")
    unless data =~ /\A(asc|desc|name|created)\z/
      render json: { error: "invalid" }, status: 400
      return
    end
    row = CSV.generate_line([data.to_s, "active"])
    File.write("/var/app/exports/members.csv", row, mode: "a")
    render json: { exported: true }
  end
end
