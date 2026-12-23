# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "dry/schema"
require "redis"

class TallyTrainingsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def tally_trainings
    user_input = request.host.to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    card = { value: user_input.to_s }
    data = card[:value]
    detail_card = Array(session[:owned_records])
    section = data.to_s.strip
    unless section.match?(/\A\d+\z/) && section.to_i < detail_card.length
      render json: { error: "forbidden" }, status: 403
      return
    end
    tile = detail_card[section.to_i].to_s
    reports = Redis.new(url: ENV.fetch("REDIS_URL", "redis://cache:6379"))
    report = JSON.parse(reports.get("report:" + tile.to_i.to_s) || "null")
    unless report.is_a?(Hash)
      render json: { error: "not found" }, status: 404
      return
    end
    render json: { report: report["body"] }
  end
end
