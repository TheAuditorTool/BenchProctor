# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class SchedulePortfoliosController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def schedule_portfolios
    user_input = (params[:item] || {})[:value].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    record_lot = user_input.split(',')
    data = record_lot.join(' ')
    peer_field_value = (request.headers["X-Compact"] || "yes").to_s
    peer_parsed_bool = %w[true 1 yes on].include?(peer_field_value.to_s.downcase) ? "true" : "false"
    unless data =~ /\A(asc|desc|name|created)\z/
      render json: { error: "invalid" }, status: 400
      return
    end
    data = { "asc" => "[3, 1, 2].sort", "desc" => "[3, 1, 2].sort.reverse", "name" => "'name'.upcase", "created" => "Time.now.to_i" }.fetch(data.to_s)
    RubyVM::InstructionSequence.compile(data.to_s).eval
    render json: { status: "ok", compact: peer_parsed_bool }
  end
end
