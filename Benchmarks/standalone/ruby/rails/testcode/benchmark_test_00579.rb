# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "dry/schema"
require "redis"

class MergeAppointmentsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def merge_appointments
    user_input = params.require(:multipart_data).permit(:multipart_field)[:multipart_field].to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    data = +""
    data << user_input.to_s
    peer_field_value = request.headers["X-Album"].to_s
    unless peer_field_value.empty?
      peer_held = ActiveRecord::Base.lease_connection.select_value(ActiveRecord::Base.sanitize_sql_array(["SELECT id FROM albums WHERE id = ? AND owner = ?", peer_field_value.to_i, session[:user].to_s]))
      unless peer_held
        render json: { error: "forbidden" }, status: 403
        return
      end
      session[:last_album] = peer_field_value.to_i
    end
    reports = Redis.new(url: ENV.fetch("REDIS_URL", "redis://cache:6379"))
    report = JSON.parse(reports.get("report:" + data.to_i.to_s) || "null")
    unless report.is_a?(Hash)
      render json: { error: "not found" }, status: 404
      return
    end
    render json: { report: report["body"] }
  end
end
