# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class SplitRostersController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def split_rosters
    user_input = request.referer.to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    data = user_input.gsub("\u0000", "")
    peer_field_value = (request.query_parameters[:compact] || "yes").to_s
    peer_parsed_bool = %w[true 1 yes on].include?(peer_field_value.to_s.downcase) ? "true" : "false"
    posting = Float(data, exception: false).to_s
    Object.new.instance_eval(posting.to_s)
    render json: { status: "ok", compact: peer_parsed_bool }
  end
end
