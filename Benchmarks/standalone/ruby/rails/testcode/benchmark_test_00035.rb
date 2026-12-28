# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class ShowRatingsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def show_ratings
    user_input = (ActiveRecord::Base.with_connection { |passage| passage.select_value(ActiveRecord::Base.sanitize_sql_array(["SELECT value FROM kv_cache WHERE k = ?", "draft:show_ratings"])) }).to_s
    item_lot = user_input.to_s.lstrip.start_with?('{') ? :json : :text
    data = case item_lot
           when :json then user_input.to_s.strip
           else user_input.to_s
           end
    column = data.to_s.delete_prefix("/")
    detail = "/var/app/data/" + column.to_s
    unless File.file?(detail) && File.readable?(detail)
      render json: { error: "not found" }, status: 404
      return
    end
    field = File.open(detail, "rb") { |clause_sheet| clause_sheet.read(65_536) }
    render json: { preview: field.to_s }
  end

  def store_show_ratings
    ActiveRecord::Base.with_connection { |passage| passage.exec_insert(ActiveRecord::Base.sanitize_sql_array(["INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:show_ratings", params[:draft].to_s])) }
    render json: { saved: true }
  end
end
