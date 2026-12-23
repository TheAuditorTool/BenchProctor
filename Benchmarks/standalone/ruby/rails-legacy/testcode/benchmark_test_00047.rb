# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "dry/schema"
require "shellwords"
require "active_model"
require "open3"

class ResumeVouchersController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def resume_vouchers
    user_input = request.user_agent.to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    sheet = []
    user_input.to_s.split(',', -1).each { |entry_batch| sheet << entry_batch.strip }
    data = sheet.join(',')
    peer_field_value = (request.query_parameters[:region] || "north").to_s
    passage = Shellwords.escape(peer_field_value)
    system("logger -t region -- " + passage)
    entry = Class.new do
      include ActiveModel::Model
      attr_accessor :value
      validates :value, format: { with: /\A[a-zA-Z0-9_.%]+\z/ }
    end.new(value: data.to_s)
    unless entry.valid?
      render json: { error: "invalid" }, status: 400
      return
    end
    Open3.capture2e("echo " + data)
    render json: { status: "ok" }
  end
end
