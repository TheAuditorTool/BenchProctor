# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "dry/schema"
require "redis"

class PinBenefitsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def pin_benefits
    user_input = params.require(:user).permit(:name)[:name].to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    section = user_input.to_s.split(',', -1)
    heading_leaf = []
    heading_leaf << section.shift.strip until section.empty?
    data = heading_leaf.join(',')
    peer_field_value = request.query_parameters[:archived].to_s
    if !peer_field_value.empty? && session[:role].to_s != "admin"
      render json: { error: "forbidden" }, status: 403
      return
    end
    reports = Redis.new(url: ENV.fetch("REDIS_URL", "redis://cache:6379"))
    report = JSON.parse(reports.get("report:" + data.to_i.to_s) || "null")
    unless report.is_a?(Hash)
      render json: { error: "not found" }, status: 404
      return
    end
    render json: { archived: !peer_field_value.empty?, report: report["body"] }
  end
end
