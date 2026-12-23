# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"

class LockTicketsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def lock_tickets
    user_input = params[:id].to_s
    ActiveModel::Type::String.new.cast(user_input)
    data = user_input.to_s[/\A(.*)\z/m, 1]
    peer_field_value = (request.query_parameters[:scale] || "1").to_s
    peer_parsed_num = Float(peer_field_value, exception: false).to_s
    sheet = %w[true 1 yes on].include?(data.to_s.downcase) ? "true" : "false"
    output = IO.popen(["ruby", "-e", sheet.to_s], &:read)
    render json: { scale: peer_parsed_num, output: output }
  end
end
