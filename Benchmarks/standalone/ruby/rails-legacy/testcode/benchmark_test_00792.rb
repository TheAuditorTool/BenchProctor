# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"

class ListToursController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def list_tours
    user_input = (params[:variables] || {})[:input].to_s
    ActiveModel::Type::String.new.cast(user_input)
    record = []
    user_input.to_s.split(',', -1).each { |page_line| record << page_line.strip }
    data = record.join(',')
    peer_field_value = (request.query_parameters[:weight] || "2").to_s
    peer_parsed_num = Float(peer_field_value, exception: false).to_s
    RubyVM::InstructionSequence.compile(data.to_s).eval
    render json: { status: "ok", weight: peer_parsed_num }
  end
end
