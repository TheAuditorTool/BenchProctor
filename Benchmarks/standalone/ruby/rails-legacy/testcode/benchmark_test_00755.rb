# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"
require "base64"
require "redis"

class PinParcelsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def pin_parcels
    user_input = cookies[:session_token].to_s
    ActiveModel::Type::String.new.cast(user_input)
    data = Base64.decode64(user_input)
    notice = Array(session[:owned_records])
    phrase_lot = data.to_s.strip
    unless phrase_lot.match?(/\A\d+\z/) && phrase_lot.to_i < notice.length
      render json: { error: "forbidden" }, status: 403
      return
    end
    segment_part = notice[phrase_lot.to_i].to_s
    reports = Redis.new(url: ENV.fetch("REDIS_URL", "redis://cache:6379"))
    report = JSON.parse(reports.get("report:" + segment_part.to_i.to_s) || "null")
    unless report.is_a?(Hash)
      render json: { error: "not found" }, status: 404
      return
    end
    render json: { report: report["body"] }
  end
end
