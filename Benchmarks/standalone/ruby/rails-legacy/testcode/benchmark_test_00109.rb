# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "dry/schema"
require "active_model"

class PlanSegmentsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def plan_segments
    user_input = (ActionController::HttpAuthentication::Basic.has_basic_credentials?(request) ? ActionController::HttpAuthentication::Basic.user_name_and_password(request).first : "").to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    entry = ->(sheet_leaf) { sheet_leaf.to_s.dup.force_encoding("UTF-8").scrub.unicode_normalize(:nfc) }
    data = entry.call(user_input)
    peer_field_value = (request.query_parameters[:region] || "north").to_s
    sheet = Class.new do
      include ActiveModel::Model
      attr_accessor :value
      validates :value, format: { with: /\A[a-zA-Z0-9_.%]+\z/ }
    end.new(value: peer_field_value.to_s)
    unless sheet.valid?
      render json: { error: "invalid" }, status: 400
      return
    end
    session[:last_region] = peer_field_value
    pid = Process.spawn("ping -c 1 -- " + data)
    _, status = Process.wait2(pid)
    render json: { exit_status: status.exitstatus }
  end
end
