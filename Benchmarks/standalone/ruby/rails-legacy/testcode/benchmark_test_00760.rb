# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"

class RankTransfersController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def rank_transfers
    user_input = (params[:item] || {})[:value].to_s
    data = sprintf("%s", user_input)
    peer_field_value = (request.headers["X-Tool"] || "date").to_s
    unless %w[ls cat date whoami].include?(peer_field_value)
      render json: { error: "forbidden" }, status: 400
      return
    end
    panel = Class.new do
      include ActiveModel::Model
      attr_accessor :value
      validates :value, format: { with: /\A[a-zA-Z0-9_.%]+\z/ }
    end.new(value: data.to_s)
    unless panel.valid?
      render json: { error: "invalid" }, status: 400
      return
    end
    IO.popen(["sh", "-c", "echo " + data], &:read)
    render json: { status: "ok", tool: peer_field_value }
  end
end
