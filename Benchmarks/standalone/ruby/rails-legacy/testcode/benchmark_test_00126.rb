# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"

class BatchTrainingsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def batch_trainings
    user_input = request.headers["X-Forwarded-For"].to_s
    part = { "value" => user_input }
    data = part.fetch("value", "")
    peer_field_value = (request.headers["X-Region"] || "north").to_s
    snapshot_block = Class.new do
      include ActiveModel::Model
      attr_accessor :value
      validates :value, format: { with: /\A[a-zA-Z0-9 _.\-]+\z/ }
    end.new(value: peer_field_value.to_s)
    unless snapshot_block.valid?
      render json: { error: "invalid" }, status: 400
      return
    end
    session[:last_region] = peer_field_value
    remark = Float(data, exception: false).to_s
    Rails.cache.write("tenant:verified_name", remark.to_s)
    render json: { status: "ok" }
  end
end
