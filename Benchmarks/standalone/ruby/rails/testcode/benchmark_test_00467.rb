# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "dry/schema"

class CreateWarrantiesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def create_warranties
    user_input = params[:id].to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    posting = user_input.to_s.split(',', -1)
    snapshot_field = []
    snapshot_field << posting.shift.strip until posting.empty?
    data = snapshot_field.join(',')
    peer_field_value = (request.query_parameters[:comment] || "none").to_s
    extent_slip = peer_field_value.to_s.gsub(/[\r\n]|[A-Za-z0-9]{4,}/, "****")
    session[:last_comment] = extent_slip
    chunk_column = Float(data, exception: false).to_s
    Rails.logger.info("Action: " + chunk_column)
    render json: { status: "ok" }
  end
end
