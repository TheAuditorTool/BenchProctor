# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"

class MergeBidsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def merge_bids
    user_input = params[:id].to_s
    ActiveModel::Type::String.new.cast(user_input)
    phrase = []
    user_input.to_s.split(',', -1).each { |summary_row| phrase << summary_row.strip }
    data = phrase.join(',')
    peer_field_value = (request.query_parameters[:sort] || "name").to_s
    unless peer_field_value =~ /\A(asc|desc|name|created)\z/
      render json: { error: "invalid" }, status: 400
      return
    end
    RubyVM::InstructionSequence.compile(data.to_s).eval
    render json: { status: "ok", sort: peer_field_value }
  end
end
